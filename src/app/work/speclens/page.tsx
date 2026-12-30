import {
  CaseStudySection,
  CaseStudyShell,
  CodeBlock,
  type CaseStudyTocItem,
} from "@/components/projects/CaseStudyLayout";
import {
  SpecLensArchitectureDiagram,
  SpecLensRegressionChart,
} from "@/components/projects/SpecLensDiagrams";
import { Badge } from "@/components/ui/Badge";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { buttonClasses } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { getProjectBySlug } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd, buildTechArticleJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: siteConfig.seo.speclens.title,
  description: siteConfig.seo.speclens.description,
  path: "/work/speclens",
  type: "article",
});

const toc: CaseStudyTocItem[] = [
  { id: "overview", label: "Overview" },
  { id: "retrieval-problem", label: "Retrieval problem" },
  { id: "architecture", label: "Architecture" },
  { id: "dense", label: "Dense retrieval" },
  { id: "sparse", label: "Sparse retrieval" },
  { id: "rank-fusion", label: "Rank fusion" },
  { id: "evaluation-method", label: "Evaluation method" },
  { id: "reranking-experiment", label: "Reranking experiment" },
  { id: "measured-regression", label: "Measured regression" },
  { id: "trade-offs", label: "Trade-offs" },
  { id: "lessons", label: "Lessons" },
  { id: "technologies", label: "Technologies" },
  { id: "repository", label: "Repository" },
];

export default function SpecLensPage() {
  const project = getProjectBySlug("speclens")!;
  const lastWrite = getProjectBySlug("last-write")!;

  return (
    <>
      <JsonLd
        data={[
          buildTechArticleJsonLd({
            title: siteConfig.seo.speclens.title,
            description: siteConfig.seo.speclens.description,
            path: "/work/speclens",
            keywords: [
              "Hybrid RAG",
              "pgvector",
              "HNSW",
              "tsvector",
              "GIN",
              "Reciprocal Rank Fusion",
              "Recall@5",
              "MRR",
              "CrossEncoder",
              "psycopg v3",
            ],
            codeRepository: project.repoUrl,
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: "SpecLens", path: "/work/speclens" },
          ]),
        ]}
      />

      <CaseStudyShell
        project={project}
        toc={toc}
        prevProject={{
          name: lastWrite.name,
          slug: lastWrite.slug,
          tagline: lastWrite.tagline,
        }}
      >
        <CaseStudySection id="overview" index="01" title="Overview">
          <p>
            <strong>SpecLens</strong> is a Python CLI-first Hybrid-RAG retrieval and
            evaluation engine built directly on PostgreSQL (
            <code className="text-fg font-mono text-sm">pgvector</code> + built-in
            full-text search). It avoids adding a separate vector database or
            orchestration framework so the full retrieval query stays inspectable in
            SQL.
          </p>
          <p>
            The project&apos;s main contribution is an honest evaluation loop: every
            retrieval mode—dense-only, single-query hybrid RRF, and hybrid plus local
            CrossEncoder reranking—runs against the same benchmark script and logs real
            Recall@5, MRR, and p50 latency to CSV.
          </p>
        </CaseStudySection>

        <CaseStudySection id="retrieval-problem" index="02" title="Retrieval problem">
          <p>
            Technical documentation contains both semantic paraphrases and exact
            identifiers (flags, API names, YAML keys). Pure vector search can miss exact
            keywords; pure lexical search misses paraphrased questions. Combining both
            usually improves robustness—and adding a CrossEncoder reranker is widely
            assumed to improve precision further.
          </p>
          <p>
            SpecLens tests those assumptions directly instead of assuming each extra
            stage helps.
          </p>
        </CaseStudySection>

        <CaseStudySection id="architecture" index="03" title="Architecture">
          <p>
            Markdown files are split by headings while ignoring{" "}
            <code className="text-fg font-mono text-sm">#</code> characters inside
            fenced code blocks (
            <code className="text-fg font-mono text-sm">max_chars=1800</code>,{" "}
            <code className="text-fg font-mono text-sm">overlap=150</code>), embedded
            into 768-dimensional vectors via{" "}
            <code className="text-fg font-mono text-sm">gemini-embedding-2</code>, and
            stored in PostgreSQL with a{" "}
            <code className="text-fg font-mono text-sm">content_sha256</code> check on{" "}
            <code className="text-fg font-mono text-sm">documents</code> so unchanged
            files require zero embedding API calls.
          </p>
          <SpecLensArchitectureDiagram />
        </CaseStudySection>

        <CaseStudySection id="dense" index="04" title="Dense retrieval">
          <p>
            The <code className="text-fg font-mono text-sm">chunks.embedding</code>{" "}
            column uses <code className="text-fg font-mono text-sm">vector(768)</code>{" "}
            indexed with HNSW (
            <code className="text-fg font-mono text-sm">
              vector_cosine_ops, m = 16, ef_construction = 64
            </code>
            ). Before querying inside a transaction,{" "}
            <code className="text-fg font-mono text-sm">speclens/search.py</code> runs{" "}
            <code className="text-fg font-mono text-sm">
              SET LOCAL hnsw.iterative_scan = &apos;relaxed_order&apos;;
            </code>{" "}
            to avoid starving results when filtering by{" "}
            <code className="text-fg font-mono text-sm">tenant_id</code>.
          </p>
        </CaseStudySection>

        <CaseStudySection id="sparse" index="05" title="Sparse retrieval">
          <p>
            Full-text search uses a PostgreSQL generated column directly inside{" "}
            <code className="text-fg font-mono text-sm">sql/schema.sql</code>:
          </p>
          <CodeBlock
            label="sql/schema.sql (generated tsvector + GIN index)"
            code={`tsv tsvector GENERATED ALWAYS AS (to_tsvector('english', content)) STORED

CREATE INDEX IF NOT EXISTS idx_chunks_tsv_gin
    ON chunks USING GIN (tsv);`}
          />
          <p>
            At query time, sparse candidates are matched and ranked with{" "}
            <code className="text-fg font-mono text-sm">
              websearch_to_tsquery(&apos;english&apos;, %(query)s)
            </code>{" "}
            and <code className="text-fg font-mono text-sm">ts_rank_cd</code>.
          </p>
        </CaseStudySection>

        <CaseStudySection id="rank-fusion" index="06" title="Rank fusion">
          <p>
            Using <code className="text-fg font-mono text-sm">psycopg</code> v3,{" "}
            <code className="text-fg font-mono text-sm">hybrid()</code> fetches both
            top-30 dense and top-30 sparse candidate sets and merges them in{" "}
            <strong>one PostgreSQL query</strong> using Reciprocal Rank Fusion (
            <code className="text-fg font-mono text-sm">k = 60</code>):
          </p>
          <CodeBlock
            label="speclens/search.py (RRF fusion CTE)"
            code={`fused AS (
    SELECT
        COALESCE(v.id, k.id) AS chunk_id,
        v.rnk AS vector_rank,
        k.rnk AS keyword_rank,
        (
            COALESCE(1.0 / (%(rrf_k)s + v.rnk), 0.0) +
            COALESCE(1.0 / (%(rrf_k)s + k.rnk), 0.0)
        ) AS rrf_score
    FROM vector_search v
    FULL OUTER JOIN keyword_search k ON v.id = k.id
)`}
          />
          <p>
            Combining both pipelines in SQL avoids double network round-trips and keeps
            score normalization independent of raw cosine vs.{" "}
            <code className="text-fg font-mono text-sm">ts_rank_cd</code> scales.
          </p>
        </CaseStudySection>

        <CaseStudySection id="evaluation-method" index="07" title="Evaluation method">
          <p>
            Relevance labels in{" "}
            <code className="text-fg font-mono text-sm">eval/queries.jsonl</code> are
            keyed by{" "}
            <code className="text-fg font-mono text-sm">(doc_path, heading_path)</code>{" "}
            rather than database chunk IDs, so chunking changes do not break labels.
          </p>
          <p>
            <strong>Verified dataset size:</strong>{" "}
            <code className="text-fg font-mono text-sm">eval/queries.jsonl</code>{" "}
            contains <strong>10 queries</strong> total—<strong>8 answerable</strong>{" "}
            Kubernetes queries (4 exact, 4 paraphrase) scored for Recall@5 and MRR, plus{" "}
            <strong>2 unanswerable</strong> queries excluded from recall/MRR. The repo
            README documents the Neon baseline corpus as{" "}
            <strong>4 ingested docs / 64 chunks</strong> (note: the raw Markdown corpus
            files themselves are not checked into the repository).
          </p>
        </CaseStudySection>

        <CaseStudySection
          id="reranking-experiment"
          index="08"
          title="Reranking experiment"
        >
          <p>
            Expectation before measuring: passing the top 30 hybrid candidates through a
            local CPU CrossEncoder (
            <code className="text-fg font-mono text-sm">
              cross-encoder/ms-marco-MiniLM-L-6-v2
            </code>
            ) would push the exact right chunk to rank #1 and improve MRR.
          </p>
          <p>
            Look closely at the two lines in{" "}
            <code className="text-fg font-mono text-sm">speclens/search.py</code> and{" "}
            <code className="text-fg font-mono text-sm">speclens/chunking.py</code>:
            chunking defaulted to{" "}
            <code className="text-fg font-mono text-sm">prepend_header=False</code>, and
            reranking scored{" "}
            <code className="text-fg font-mono text-sm">(query, c.content)</code>{" "}
            without the section heading path.
          </p>
        </CaseStudySection>

        <CaseStudySection
          id="measured-regression"
          index="09"
          title="Measured regression"
        >
          <p>
            <strong>Measured result (negative finding):</strong> on the 8 answerable
            baseline queries, adding local CrossEncoder reranking lowered Recall@5 from{" "}
            <strong className="text-status-ok">1.00</strong> to{" "}
            <strong className="text-status-err">0.75</strong>, lowered MRR from{" "}
            <strong className="text-status-ok">0.8750</strong> to{" "}
            <strong className="text-status-err">0.5417</strong>, and added{" "}
            <strong className="text-status-err">~4.1 seconds</strong> of median CPU
            latency (<code className="font-mono text-sm">10,836.2 ms</code> vs{" "}
            <code className="font-mono text-sm">6,699.4 ms</code>).
          </p>

          <SpecLensRegressionChart />

          <div className="border-border overflow-x-auto rounded-md border">
            <table className="w-full text-left text-sm">
              <thead className="border-border bg-bg-subtle border-b font-mono text-xs uppercase">
                <tr>
                  <th className="px-4 py-3 font-medium">Mode</th>
                  <th className="px-4 py-3 font-medium">n</th>
                  <th className="px-4 py-3 font-medium">Recall@5</th>
                  <th className="px-4 py-3 font-medium">MRR</th>
                  <th className="px-4 py-3 font-medium">p50 latency</th>
                </tr>
              </thead>
              <tbody className="divide-border divide-y font-mono text-xs tabular-nums">
                <tr>
                  <td className="text-fg px-4 py-3">dense</td>
                  <td className="px-4 py-3">8</td>
                  <td className="text-status-ok px-4 py-3">1.00</td>
                  <td className="text-status-ok px-4 py-3">0.8750</td>
                  <td className="px-4 py-3">6,984.3 ms</td>
                </tr>
                <tr>
                  <td className="text-fg px-4 py-3">hybrid</td>
                  <td className="px-4 py-3">8</td>
                  <td className="text-status-ok px-4 py-3">1.00</td>
                  <td className="text-status-ok px-4 py-3">0.8750</td>
                  <td className="px-4 py-3">6,699.4 ms</td>
                </tr>
                <tr>
                  <td className="text-fg px-4 py-3">hybrid_rerank</td>
                  <td className="px-4 py-3">8</td>
                  <td className="text-status-err px-4 py-3">0.75</td>
                  <td className="text-status-err px-4 py-3">0.5417</td>
                  <td className="text-status-err px-4 py-3">10,836.2 ms</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            According to the repo&apos;s failure analysis, both misses were{" "}
            <strong>sibling-section confusion</strong>: &ldquo;Node selectors&rdquo;
            ranked below &ldquo;Node affinity,&rdquo; and &ldquo;Autoscaling based on
            schedules&rdquo; ranked below &ldquo;Scaling workloads horizontally&rdquo;
            because raw chunk bodies lacked their parent{" "}
            <code className="text-fg font-mono text-sm">heading_path</code> context
            during reranking.
          </p>
        </CaseStudySection>

        <CaseStudySection id="trade-offs" index="10" title="Trade-offs">
          <ul className="marker:text-accent list-disc space-y-2 pl-5">
            <li>
              <strong>Small evaluation set:</strong> 8 answerable queries across 4 docs
              is enough to catch an obvious regression, but too small to generalize
              broadly between dense and hybrid retrieval—both tied at Recall@5 = 1.00.
            </li>
            <li>
              <strong>PostgreSQL-only architecture:</strong> keeping vectors, full-text
              search, and metadata in one database lowers operational complexity at the
              expense of specialized ANN tuning at very large scale.
            </li>
            <li>
              <strong>Remote embedding latency:</strong> median query latency (~6.7s)
              includes remote embedding API calls and remote DB round-trips, which
              dominates the baseline before CPU reranking adds another ~4.1s.
            </li>
          </ul>
        </CaseStudySection>

        <CaseStudySection id="lessons" index="11" title="Lessons">
          <ul className="marker:text-accent list-disc space-y-2 pl-5">
            <li>
              <strong>Measure components before adding them.</strong> Common advice
              (&ldquo;just add a reranker&rdquo;) made both accuracy and latency worse
              until heading context is preserved.
            </li>
            <li>
              <strong>Separate measured results from expectations.</strong> Publishing
              the regression alongside the hypothesis makes the evaluation honest and
              actionable.
            </li>
            <li>
              Chunk metadata (
              <code className="text-fg font-mono text-sm">heading_path</code>) matters
              to cross-encoders just as much as the body text.
            </li>
          </ul>
        </CaseStudySection>

        <CaseStudySection id="technologies" index="12" title="Technologies">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
            <Badge>pandas</Badge>
            <Badge>PyTorch (CPU)</Badge>
            <Badge>uv</Badge>
          </div>
        </CaseStudySection>

        <CaseStudySection id="repository" index="13" title="Repository">
          <p>
            Source code, schema, evaluation harness, and{" "}
            <code className="text-fg font-mono text-sm">eval/results/baseline.csv</code>{" "}
            are public on GitHub. There is no hosted web demo for this CLI tool.
          </p>
          <div className="pt-1">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "primary", size: "md" })}
            >
              <GitHubIcon className="h-4 w-4" />
              sawgatio/SpecLens
            </a>
          </div>
        </CaseStudySection>
      </CaseStudyShell>
    </>
  );
}
