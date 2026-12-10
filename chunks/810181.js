n(321073);
var i = n(855986),
    l = n(994500),
    a = n(741961),
    s = n(287809);
n.d(
    t,
    {},
    {
        m: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MAX_SAFE_INTEGER;
            return (0, i.yK)(
                [s.default, a.A, l.A],
                () => {
                    let n = s.default.getCurrentUser()?.id,
                        i = a.A.getTypingUsers(e),
                        r = [];
                    for (let e in i) {
                        if (r.length >= t) break;
                        let i = s.default.getUser(e);
                        null != i && i.id !== n && (l.A.isBlockedOrIgnored(i.id) || r.push(i.id));
                    }
                    return r;
                },
                [e, t],
            );
        },
    },
);
