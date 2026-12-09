t.d(l, { A: () => g });
var n = t(477900);
t(582128);
var a = t(834730),
    r = t(908492);
let i = RegExp(
        "^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+(?:com|org|net|gov|edu|io|dev|app|gg|co|ai|me|tv|xyz|info|us|uk|de|fr|jp|ca|au)(?:/[^\\s?#]*)?$",
        "i",
    ),
    s = /(`[^`]*`|\[[^\]]*\]\([^)]*\)|<[^>\s]+>|\b[a-z][a-z0-9+.-]*:\/\/\S+)/gi,
    u = /^[("']+/,
    o = /[.,!?;:)"']+$/;
function d(e) {
    let l = u.exec(e)?.[0] ?? "",
        t = e.slice(l.length),
        n = o.exec(t)?.[0] ?? "",
        a = t.slice(0, t.length - n.length);
    return i.test(a) ? `${l}[${a}](https://${a})${n}` : e;
}
let c = /(`[^`]*`|\[[^\]]*\]\((?:[^()]|\([^()]*\))*\)|<[^>\s]+>)/g,
    f = /\bhttps?:\/\/[^\s<]+/gi,
    m = /[.,!?;:"'\]]$/,
    h = /^(?:[^()\s\\]|\([^()\s\\]*\))+$/,
    p = /^https?:\/\/(?:www\.)?([^/?#:]+)/i;
function v(e, l) {
    return e.split(l).length - 1;
}
function g(e) {
    let { text: l, variant: t, color: i, shortLinks: u = !1 } = e;
    return (0, n.jsx)(a.E, {
        variant: t,
        color: i,
        selectable: !0,
        children: (0, r.U)(
            (u
                ? l
                      .split(c)
                      .map((e, l) =>
                          l % 2 == 1
                              ? e
                              : e.replace(f, (e) => {
                                    let l = (function (e) {
                                            let l = e;
                                            for (; m.test(l) || (l.endsWith(")") && v(l, ")") > v(l, "("));)
                                                l = l.slice(0, -1);
                                            return l;
                                        })(e),
                                        t = p.exec(l)?.[1];
                                    return null != t && h.test(l) ? `[${t}](${l})${e.slice(l.length)}` : e;
                                }),
                      )
                      .join("")
                : l
            )
                .split(s)
                .map((e, l) => (l % 2 == 1 ? e : e.split(/(\s+)/).map(d).join("")))
                .join(""),
            !0,
            { allowLinks: !0 },
        ),
    });
}
