var i = n(253400),
    r = n(266665);
let a = [2, 0, 101652];
function s(e) {
    return Number.isInteger(e) && e >= 0 && e <= 0xffffffff;
}
let l = !1,
    o = 0,
    d = new Set();
function c() {
    return l;
}
n.d(
    t,
    {},
    {
        KJ: function () {
            return o;
        },
        Oz: c,
        Xs: function () {
            return (0, r.ki)()
                ? (async function () {
                      if (!l) return !1;
                      let e = o;
                      try {
                          if ((await i.Ay.isPhoenixInstalled()) !== !0) return !1;
                          let t = await i.Ay.getPhoenixVersion();
                          if (!Array.isArray(t) || 3 !== t.length || !t.every(s)) return !1;
                          let n = t.findIndex((e, t) => e !== a[t]);
                          return c() && e === o && (-1 === n || t[n] > a[n]);
                      } catch {
                          return !1;
                      }
                  })()
                : i.Ay.isPhoenixInstalled();
        },
        aw: function (e) {
            ((o += 1), (l = e), d.forEach((e) => e()));
        },
        mt: function (e) {
            return (d.add(e), () => d.delete(e));
        },
    },
);
