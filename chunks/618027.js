n.d(
    t,
    {},
    {
        A: function (e, t) {
            if (t.length < e)
                throw TypeError(e + " argument" + (e > 1 ? "s" : "") + " required, but only " + t.length + " present");
        },
    },
);
