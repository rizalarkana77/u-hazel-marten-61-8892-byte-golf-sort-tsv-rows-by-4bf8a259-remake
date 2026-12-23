let r=(require('fs').readFileSync(0)+'').split(/\r?\n/),k=x=>(x.split('	')[1]||'').replace(/\d+/g,(m,o)=>(o?'\0':'')+(m=BigInt(m)+'',1e9+m.length)+m)
r.at(-1)||r.pop()
r.sort((a,b)=>(a=k(a))<(b=k(b))?-1:a>b)
r.length&&console.log('%s',r.join(`
`))