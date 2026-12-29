n.d(
    t,
    {},
    {
        A: function (e) {
            return e
                .toLowerCase()
                .replace(/[^\p{L}\p{N}]+/gu, "-")
                .replace(/^-+|-+$/g, "");
        },
    },
);
