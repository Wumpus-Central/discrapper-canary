l(321073);
var n = l(582128),
    u = l(36491),
    r = l(998218);
let i = new Map(),
    a = new Set(),
    o = new Set([".", ",", ";", ":", "'", '"']),
    s = { ")": "(", "]": "[", "}": "{" };
function c(e) {
    return e.includes("http")
        ? [
              ...new Set(
                  (
                      e
                          .replace(/```[\s\S]*?```/g, " ")
                          .replace(/\\`|``[^`\n]*``|`[^`\n]*`/g, " ")
                          .replace(/[<>`]/g, " ")
                          .match(r.A.URL_REGEX) ?? []
                  )
                      .filter((e) => /^https?:\/\//i.test(e))
                      .map(p),
              ),
          ].slice(0, 4)
        : [];
}
function p(e) {
    let t = { "(": 0, ")": 0, "[": 0, "]": 0, "{": 0, "}": 0 };
    for (let l = 0; l < e.length; l++) {
        let n = e[l];
        n in t && t[n]++;
    }
    let l = e.length;
    for (; l > 0;) {
        let n = e[l - 1];
        if (o.has(n)) {
            l--;
            continue;
        }
        let u = s[n];
        if (null != u && t[n] > t[u]) {
            (t[n]--, l--);
            continue;
        }
        break;
    }
    return l === e.length ? e : e.slice(0, l);
}
l.d(
    t,
    {},
    {
        N$: function (e) {
            n.useEffect(() => {
                if (0 === c(e).length) return;
                let t = setTimeout(async () => {
                    await (async function (e) {
                        let t = c(e),
                            l = t.join(" ");
                        if (!(0 === t.length || i.has(l) || a.has(l))) {
                            a.add(l);
                            try {
                                let e = new Map();
                                for (let l of (await (0, u.L4)(t)).embeds ?? [])
                                    null != l.url && e.set(l.url, [...(e.get(l.url) ?? []), l]);
                                (i.size >= 100 && i.delete(i.keys().next().value ?? ""),
                                    i.set(
                                        l,
                                        [...e].flatMap((e) => {
                                            let [t, l] = e;
                                            return (
                                                (function (e, t) {
                                                    let [l] = t,
                                                        n = [];
                                                    for (let e of t.flatMap((e) => [e.image, e.thumbnail]))
                                                        e?.url == null ||
                                                            n.some((t) => t.url === e.url) ||
                                                            n.push(
                                                                null != e.proxy_url
                                                                    ? { url: e.url, proxy_url: e.proxy_url }
                                                                    : { url: e.url },
                                                            );
                                                    let u = { url: e },
                                                        r = l.provider?.name ?? l.footer?.text;
                                                    return (
                                                        null != l.title && (u.title = l.title),
                                                        null != l.description && (u.description = l.description),
                                                        null != r && (u.site = r),
                                                        l.author?.name != null && (u.author = l.author.name),
                                                        n.length > 0 && (u.images = n),
                                                        t.some((e) => null != e.video) && (u.video = !0),
                                                        null != u.title || null != u.description || null != u.images
                                                            ? u
                                                            : null
                                                    );
                                                })(t, l) ?? []
                                            );
                                        }),
                                    ));
                            } catch {
                            } finally {
                                a.delete(l);
                            }
                        }
                    })(e);
                }, 300);
                return () => clearTimeout(t);
            }, [e]);
        },
        VO: c,
        aN: function (e) {
            let t = i.get(c(e).join(" "));
            return null != t && t.length > 0 ? t : void 0;
        },
    },
);
