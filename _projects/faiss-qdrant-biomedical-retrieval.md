---
layout: single
title: "Workload-Aware Evaluation of FAISS and Qdrant for Biomedical Semantic Retrieval"
permalink: /research/faiss-qdrant-biomedical-retrieval/
author_profile: false
---

<div class="research-detail" markdown="1">
<p class="rd-kicker">RESEARCH SHOWCASE · VECTOR SEARCH · BIOMEDICAL INFORMATION RETRIEVAL</p>
<p class="rd-lead">A preliminary workload-aware comparison of FAISS and Qdrant for biomedical semantic retrieval, examining query latency, top-10 retrieval effectiveness, and small-batch update behavior under a controlled local in-memory setup.</p>

<div class="rd-tags"><span>FAISS</span><span>Qdrant</span><span>Biomedical retrieval</span><span>Sentence Transformers</span><span>BEIR TREC-COVID</span></div>

## Research question

How do a vector-search library and a vector database behave under the same small biomedical semantic-retrieval workload when the document vectors, query vectors, and retrieval depth are held constant?

## Experimental design

The source collection was BEIR TREC-COVID. A reproducible random sample of 2,000 documents (seed 42) was embedded using `sentence-transformers/all-MiniLM-L6-v2` with 384-dimensional normalized vectors.

| Component | Configuration |
|---|---|
| Corpus | BEIR TREC-COVID; 171,331 cleaned source documents |
| Indexed sample | 2,000 documents, random sample, seed 42 |
| Queries | 50 TREC-COVID queries |
| Embedding model | all-MiniLM-L6-v2; 384 dimensions |
| FAISS | IndexFlatIP exact inner-product search |
| Qdrant | In-memory collection with cosine distance |
| Retrieval depth | Top 10 |
| Latency observations | 250 per system (50 queries × 5 repeats) |
| Update test | 100-record deletion and reinsertion; five trials |

Both implementations used the same normalized vectors. This comparison concerns only the configurations evaluated here: FAISS is a similarity-search library, whereas Qdrant is a vector database.

## Key findings

<div class="rd-overview-grid">
  <article><span class="rd-step">FAISS</span><h3>0.572 ms</h3><p>Mean query latency in this benchmark.</p></article>
  <article><span class="rd-step">QDRANT</span><h3>7.690 ms</h3><p>Mean query latency in this benchmark.</p></article>
  <article><span class="rd-step">QUALITY</span><h3>Identical</h3><p>Both backends produced the same reported Recall@10 and NDCG@10.</p></article>
</div>

### Query latency

| Statistic | FAISS | Qdrant |
|---|---:|---:|
| Mean latency | 0.572 ms | 7.690 ms |
| Standard deviation | 0.558 ms | 3.252 ms |
| 95th percentile | 2.446 ms | 13.464 ms |

The median of the per-query Qdrant/FAISS latency ratios was 13.87×. This is the median of query-level ratios, not the ratio of the two mean latencies.

<figure>
<svg viewBox="0 0 760 260" role="img" aria-label="Mean query latency comparison: FAISS 0.572 milliseconds and Qdrant 7.690 milliseconds" style="width:100%;height:auto;background:#f7f9fc;border-radius:12px">
<text x="28" y="30" fill="#1c2c40" font-size="17" font-weight="700">Mean query latency (ms)</text>
<line x1="180" y1="58" x2="180" y2="214" stroke="#8292a5" stroke-width="1"/>
<line x1="180" y1="214" x2="710" y2="214" stroke="#8292a5" stroke-width="1"/>
<g fill="#536477" font-size="13"><text x="180" y="235" text-anchor="middle">0</text><text x="310" y="235" text-anchor="middle">2</text><text x="440" y="235" text-anchor="middle">4</text><text x="570" y="235" text-anchor="middle">6</text><text x="700" y="235" text-anchor="middle">8</text><text x="28" y="105">FAISS</text><text x="28" y="173">Qdrant</text></g>
<rect x="180" y="78" width="37.2" height="38" rx="7" fill="#2678ad"/><rect x="180" y="146" width="499.9" height="38" rx="7" fill="#d17b36"/>
<g fill="#17283b" font-size="14" font-weight="700"><text x="228" y="103">0.572</text><text x="690" y="171">7.690</text></g>
</svg>
<figcaption>Figure 1. Mean query latency for the two evaluated local in-memory configurations.</figcaption>
</figure>

### Retrieval effectiveness

| Metric | FAISS | Qdrant |
|---|---:|---:|
| Recall@10 | 0.0030 | 0.0030 |
| NDCG@10 | 0.1387 | 0.1387 |

The retrieval rankings were identical for the 46 queries with at least one positive relevant document in the sampled index. These are full-qrels metrics evaluated over the sampled candidate index, not full-corpus BEIR scores.

### Small-batch update behavior

| Operation | FAISS mean | Qdrant mean | Wilcoxon p-value |
|---|---:|---:|---:|
| Delete 100 records | 3.074 ms | 1.891 ms | 0.625 |
| Reinsert 100 records | 1.540 ms | 134.775 ms | 0.0625 |

Each operation used five trials. These update measurements are exploratory and underpowered; they should not be treated as definitive evidence of a general update-performance advantage.

## Interpretation

For this small, static, exact-search workload, FAISS showed lower observed query latency while both backends returned the same reported retrieval effectiveness. The result does not establish that FAISS is universally faster or better. Qdrant's database-oriented data-management capabilities were not comprehensively evaluated.

## Scope and limitations

- The index contains a random 2,000-document sample, not the full 171,331-document corpus.
- The general-purpose MiniLM encoder was used; a biomedical-specialist encoder was not used in the final CPU-based run.
- Four queries had no positive relevant documents in the sampled index. Full-qrels Recall@10 and NDCG@10 therefore reflect a constrained candidate set.
- Metadata filtering, persistent storage, remote/cloud deployment, distributed operation, concurrency, memory consumption, and production-scale throughput were not evaluated.
- Update experiments contained only five trials per system.
- Hardware and software environment details and statistical pairing should be confirmed in the final manuscript before submission.

## Future work

Future experiments should include larger corpus sizes, biomedical-specialist embedding models, approximate-nearest-neighbor indexes, payload and metadata filtering, persistent and remote deployments, concurrent workloads, memory measurements, and more update trials.

## Project materials

The public research showcase intentionally omits source code, notebooks, raw datasets, embeddings, and the full manuscript. The website's presentation markup is public, as with any static website, but the benchmark implementation is not included here.

- [GitHub profile](https://github.com/diptapaul-frontierxlab-bd)
- [Google Scholar](https://scholar.google.com/citations?user=BWGkojYAAAAJ&hl=en)

</div>
