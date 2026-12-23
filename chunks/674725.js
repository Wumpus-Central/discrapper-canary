var l = u(855986),
    t = u(580583),
    a = u(673383);
u.d(
    n,
    {},
    {
        A: function (i) {
            return (0, l.bG)([t.A], () => {
                let n = t.A.getInvite(i);
                return n?.state === a.Zb.RESOLVED ? n : null;
            });
        },
    },
);
