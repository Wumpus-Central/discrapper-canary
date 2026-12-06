var i = n(274303);
n.d(
    t,
    {},
    {
        E: function (e, t) {
            return (
                !!i.A.getUsers().some((e) => {
                    let { id: n } = e;
                    return n === t;
                }) &&
                !i.A.getValidUsers().some((t) => {
                    let { id: n } = t;
                    return n === e;
                })
            );
        },
    },
);
