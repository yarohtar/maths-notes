---
publish: true
---
$$f(x)=\sum_{k=0}^n f^{(k)}(a){(x-a)^k\over k!}+R_n(x)$$
### Integral remainder
$$R_n(x)=\frac 1 {n!}\int_a^x(x-\theta)^nf^{(n+1)}(\theta)d\theta$$
### Lagrange remainder
$$R_n(x)=\frac {f^{(n+1)}(\xi)}{(n+1)!} {(x-a)^{n+1}}$$
where $\xi$ is between $a$ and $x$