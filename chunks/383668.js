l.d(t, { A: () => v });
var n = l(477900);
l(582128);
var i = l(834730),
    a = l(642789);
let r = RegExp(
        "^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+(?:com|org|net|gov|edu|io|dev|app|gg|co|ai|me|tv|xyz|info|us|uk|de|fr|jp|ca|au)(?:/[^\\s?#]*)?$",
        "i",
    ),
    u = /(`[^`]*`|\[[^\]]*\]\([^)]*\)|<[^>\s]+>|\b[a-z][a-z0-9+.-]*:\/\/\S+)/gi,
    s = /^[("']+/,
    o = /[.,!?;:)"']+$/;
function d(e) {
    let t = s.exec(e)?.[0] ?? "",
        l = e.slice(t.length),
        n = o.exec(l)?.[0] ?? "",
        i = l.slice(0, l.length - n.length);
    return r.test(i) ? `${t}[${i}](https://${i})${n}` : e;
}
let c = /(`[^`]*`|\[[^\]]*\]\((?:[^()]|\([^()]*\))*\)|<[^>\s]+>)/g,
    f = /\bhttps?:\/\/[^\s<]+/gi,
    m = /[.,!?;:"'\]]$/,
    p = /^(?:[^()\s\\]|\([^()\s\\]*\))+$/,
    h = /^https?:\/\/(?:www\.)?([^/?#:]+)/i;
function g(e, t) {
    return e.split(t).length - 1;
}
function v(e) {
    let { text: t, variant: l, color: r, shortLinks: s = !1 } = e;
    return (0, n.jsx)(i.E, {
        variant: l,
        color: r,
        selectable: !0,
        children: (0, a.U)(
            (s
                ? t
                      .split(c)
                      .map((e, t) =>
                          t % 2 == 1
                              ? e
                              : e.replace(f, (e) => {
                                    let t = (function (e) {
                                            let t = e;
                                            for (; m.test(t) || (t.endsWith(")") && g(t, ")") > g(t, "("));)
                                                t = t.slice(0, -1);
                                            return t;
                                        })(e),
                                        l = h.exec(t)?.[1];
                                    return null != l && p.test(t) ? `[${l}](${t})${e.slice(t.length)}` : e;
                                }),
                      )
                      .join("")
                : t
            )
                .split(u)
                .map((e, t) => (t % 2 == 1 ? e : e.split(/(\s+)/).map(d).join("")))
                .join(""),
            !0,
            { allowLinks: !0 },
        ),
    });
}
