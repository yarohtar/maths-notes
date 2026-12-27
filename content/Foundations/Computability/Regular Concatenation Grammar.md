---
publish: true
---
Regular concatenation grammar RCG from $G=(\Sigma,V,S,P)$ and $G'=(\Sigma,V',S',P')$
Define $P^+=P'\cup P-\{ A\to a; A\to a\in P \}\cup \{ A\to aS';A\to a\in P \}$
and get the new grammar $G^+ =(\Sigma,V\cup V',S,P^+)$