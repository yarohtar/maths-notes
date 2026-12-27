---
publish: true
---

$$
\lvert \braket{ f | g }  \rvert \leq \lVert f \rVert _{p} \lVert g \rVert _{q}
$$
where $\frac{1}{p}+\frac{1}{q}=1$.
### Example
$$
\lvert \braket{ f^{k} | g^{n-k} }  \rvert \leq \lVert f \rVert ^{k}_{n} \lVert g \rVert _{n} ^{n-k}
$$
using $p=\frac{n}{k}$ and $q=\frac{n}{n-k}$.





### Linear Analysis (old)
For $1<p<\infty$, the conjugate index to $p$ is the $1<q<\infty$ with $\frac{1}{p}+\frac{1}{q}=1$
### Lemma
Let $p,q$ be conjugate and $a,b\geq 0$. Then $ab\leq \frac{a^p}{p}+\frac{b^q}{q}$.
#### Proof
WLOG $a,b>0$. Put $x=a^p,y=b^q$.
So need to show that $x^{\frac{1}{p}}y^{\frac{1}{q}}\leq \frac{x}{p}+\frac{y}{q}$. 
Take $\log$ and then it's immediate from concavity of $\log$.

### Hölder's inequality
Let $p$, $q$ be conjugate and $x\in l_{p},y\in l_{q}$. 
Then $(x_{n}y_{n})\in l_{1}$ with $||(x_{n}y_{n})||\leq ||x||_{p}||y||_{q}$ (see [[L norms]]).
#### Proof
WLOG have $||x||_{p}=1, ||y||_{q}=1$. 
Now for every $n$ have $|x_{n}y_{n}|\leq \frac{|x_{n}|^p}{p}+\frac{|y_{n}|^q}{q}$ (due to lemma). 
Now sum and get $LHS\leq RHS\leq 1$.
