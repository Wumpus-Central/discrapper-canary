var i,
    l = t(582128),
    s = (((i = {})[(i.NONE = 0)] = "NONE"), (i[(i.NO_INVITE = 1)] = "NO_INVITE"), (i[(i.MINIMAL = 2)] = "MINIMAL"), i);
let r = l.createContext(0);
t.d(
    n,
    {},
    {
        Ay: r,
        Bx: function () {
            return l.useContext(r);
        },
        bf: function (e) {
            return null == e ? 0 : e <= 550 ? 2 : +(e <= 650);
        },
        vs: s,
    },
);
