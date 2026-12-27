---
publish: true
---
Let $X$ be a [[Discrete Memoryless Source]] taking values in $A$
Let $f$ be a [[Code]]
Define the word length as a [[Random Variable]] 
$$
S=\lvert f(X) \rvert 
$$
The expected word length is
$$
\mathbb{E}(S) = \sum_{\mu \in A} \mathbb{P}(X=\mu) \lvert f(\mu) \rvert 
$$
