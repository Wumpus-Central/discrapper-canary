r.d(
    t,
    {},
    {
        o: function (e, t) {
            let r = /^(pr:[^/#]+\/[^/#]+)#\d+$/.exec(e)?.[1];
            if (null == r || null == t) return [e];
            try {
                let s = JSON.parse(t);
                if (!Array.isArray(s) || !Array.isArray(s[2])) return [e];
                return [
                    e,
                    ...s[2].flatMap((e) =>
                        Array.isArray(e) && "number" == typeof e[0] && Number.isSafeInteger(e[0]) && !(e[0] <= 0)
                            ? [`${r}#${e[0]}`]
                            : [],
                    ),
                ];
            } catch {
                return [e];
            }
        },
    },
);
