var l = e(258576),
    u = e(792996);
e.d(
    n,
    {},
    {
        A: function (t) {
            let n = t.detail?.trim();
            return null != n && "" !== n
                ? n
                : 20088 === t.code
                  ? u.intl.string(l.default.UXEDPw)
                  : u.intl.string(l.default.gMWZeG);
        },
    },
);
