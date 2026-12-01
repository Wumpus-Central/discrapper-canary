var n = r(582128),
    i = r(859141),
    a = r.n(i),
    o = {};
r.d(
    t,
    {},
    {
        A: function (e, t) {
            void 0 === t && (t = a());
            var r = (0, n.useRef)(o),
                i = r.current;
            return (
                (0, n.useEffect)(function () {
                    r.current = i;
                }),
                (r.current !== o && t(e, r.current)) || (i = e),
                i
            );
        },
    },
);
