let i = new Map(),
    l = new Set();
n.d(
    t,
    {},
    {
        GJ: function (e, t) {
            null != t ? t(e) : (e.preventDefault(), e.stopPropagation());
        },
        _p: function (e) {
            return i.get(e);
        },
        c_: function (e) {
            return (
                l.add(e),
                () => {
                    l.delete(e);
                }
            );
        },
    },
);
