n.d(
    t,
    {},
    {
        A: function (e) {
            return function (t, n) {
                var r;
                if (
                    "formatting" === (null != n && n.context ? String(n.context) : "standalone") &&
                    e.formattingValues
                ) {
                    var a = e.defaultFormattingWidth || e.defaultWidth,
                        o = null != n && n.width ? String(n.width) : a;
                    r = e.formattingValues[o] || e.formattingValues[a];
                } else {
                    var i = e.defaultWidth,
                        u = null != n && n.width ? String(n.width) : e.defaultWidth;
                    r = e.values[u] || e.values[i];
                }
                return r[e.argumentCallback ? e.argumentCallback(t) : t];
            };
        },
    },
);
