n.d(t, { A: () => b });
var l = n(477900);
n(582128);
var r = n(834730),
    i = n(505932);
let a = RegExp(
        "^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+(?:com|org|net|gov|edu|io|dev|app|gg|co|ai|me|tv|xyz|info|us|uk|de|fr|jp|ca|au)(?:/[^\\s?#]*)?$",
        "i",
    ),
    u = /(`[^`]*`|\[[^\]]*\]\([^)]*\)|<[^>\s]+>|\b[a-z][a-z0-9+.-]*:\/\/\S+)/gi,
    s = /^[("']+/,
    o = /[.,!?;:)"']+$/;
function c(e) {
    let t = s.exec(e)?.[0] ?? "",
        n = e.slice(t.length),
        l = o.exec(n)?.[0] ?? "",
        r = n.slice(0, n.length - l.length);
    return a.test(r) ? `${t}[${r}](https://${r})${l}` : e;
}
let d = /(`[^`]*`|\[[^\]]*\]\((?:[^()]|\([^()]*\))*\)|<[^>\s]+>)/g,
    f = /\bhttps?:\/\/[^\s<]+/gi,
    h = /[.,!?;:"'\]]$/,
    p = /^(?:[^()\s\\]|\([^()\s\\]*\))+$/,
    g = /^https?:\/\/(?:www\.)?([^/?#:]+)/i;
function m(e, t) {
    return e.split(t).length - 1;
}
function b(e) {
    let { text: t, variant: n, color: a, shortLinks: s = !1 } = e;
    return (0, l.jsx)(r.E, {
        variant: n,
        color: a,
        selectable: !0,
        children: (0, i.U)(
            (s
                ? t
                      .split(d)
                      .map((e, t) =>
                          t % 2 == 1
                              ? e
                              : e.replace(f, (e) => {
                                    let t = (function (e) {
                                            let t = e;
                                            for (; h.test(t) || (t.endsWith(")") && m(t, ")") > m(t, "("));)
                                                t = t.slice(0, -1);
                                            return t;
                                        })(e),
                                        n = g.exec(t)?.[1];
                                    return null != n && p.test(t) ? `[${n}](${t})${e.slice(t.length)}` : e;
                                }),
                      )
                      .join("")
                : t
            )
                .split(u)
                .map((e, t) => (t % 2 == 1 ? e : e.split(/(\s+)/).map(c).join("")))
                .join(""),
            !0,
            { allowLinks: !0 },
        ),
    });
}
