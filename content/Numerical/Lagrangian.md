---
publish: true
---
Let $F$ be either $\mathbb{R}$ or $\mathbb{C}$.
Let $V$ be a [[Vector Space]] over $F$ and $X\subseteq V$.
Let also $W$ be an [[Inner Product Space]] over $F$.
Let $f:X\to F$ and $g:X\to W$. 
Then we define the Lagrangian for $f$ and $g$ as:
$$
L(x,\lambda) = f(x) + \braket{ \lambda | g(x) } 
$$
where $L:V\times W\to F$.
When the inner product is a dot product and $W=\mathbb{R}^{m}$ this is just:
$$
L(x,\lambda)=f(x)+\lambda^{T} g(x)
$$
