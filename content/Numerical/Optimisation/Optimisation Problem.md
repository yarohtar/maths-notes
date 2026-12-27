---
publish: true
---
Let $f:\mathbb{R}^{n}\to \mathbb{R}$, $X\subseteq \mathbb{R}^{n}$, $h:X\to \mathbb{R}^{m}$ and $b\in \mathbb{R}^{m}$.
An optimisation problem is a problem of the form:
> [!problem]
> $$
> \begin{aligned}
>
&\text{minimise} && f(x) \\
> &\text{subject to} && h(x)=b \\
>  &  &  & x\in X 
> \end{aligned}
> $$

[[Functional Constraint]]
[[Regional Constraint]]
[[Decision Variables]]
[[Feasible]]
[[Optimal]]
[[Optimal Cost]]

### Note
We can encode a constraint of the form $h(x)\leq b$ as
$$
h(x)+s=b
$$
where the [[Regional Constraint]] is now
$$
(x,s)\in \{ (x,s):x\in X \land s\geq 0 \} \subseteq \mathbb{R}^{2n}
$$
