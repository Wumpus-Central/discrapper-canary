n(321073);
var i = n(855986),
    l = n(994500),
    s = n(741961),
    a = n(287809);
n.d(
    t,
    {},
    {
        m: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MAX_SAFE_INTEGER;
            return (0, i.yK)(
                [a.default, s.A, l.A],
                () => {
                    let n = a.default.getCurrentUser()?.id,
                        i = s.A.getTypingUsers(e),
                        r = [];
                    for (let e in i) {
                        if (r.length >= t) break;
                        let i = a.default.getUser(e);
                        null != i && i.id !== n && (l.A.isBlockedOrIgnored(i.id) || r.push(i.id));
                    }
                    return r;
                },
                [e, t],
            );
        },
    },
);
