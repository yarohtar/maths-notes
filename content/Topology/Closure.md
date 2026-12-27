---
publish: true
---
Let $A$ be a subset of a [[Topological Space]] $X$.
We define 
$$
\overline A=\bigcap_{A\subseteq F\text{ closed}}F
$$
as the closure of $A$.

### Lemma
$$
\overline A = \{x\in X: \forall U\subset X\text{ nbd of } x, U\cap A=\emptyset\}=A\cup A'
$$
where $A'$ is the set of [[Accumulation Points]].
Thus $\overline{A}$ is closed.
