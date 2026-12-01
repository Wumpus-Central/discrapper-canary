let n = r(4144),
    i = r(481558);
e.exports = (e, t, r) => {
    let a = [],
        o = null,
        s = null,
        l = e.sort((e, t) => i(e, t, r));
    for (let e of l) n(e, t, r) ? ((s = e), o || (o = e)) : (s && a.push([o, s]), (s = null), (o = null));
    o && a.push([o, null]);
    let u = [];
    for (let [e, t] of a)
        e === t
            ? u.push(e)
            : t || e !== l[0]
              ? t
                  ? e === l[0]
                      ? u.push(`<=${t}`)
                      : u.push(`${e} - ${t}`)
                  : u.push(`>=${e}`)
              : u.push("*");
    let c = u.join(" || "),
        d = "string" == typeof t.raw ? t.raw : String(t);
    return c.length < d.length ? c : t;
};
