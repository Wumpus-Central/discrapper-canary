function _(t) {
    return t.input_tokens + t.cache_creation_input_tokens + t.cache_read_input_tokens;
}
e.d(
    n,
    {},
    {
        CA: function (t) {
            let n = _(t);
            return 0 === n ? 0 : t.cache_read_input_tokens / n;
        },
        a7: function (t) {
            return Math.floor(100 * t);
        },
        aM: function (t) {
            return t.input_tokens + t.output_tokens + t.cache_creation_input_tokens + t.cache_read_input_tokens;
        },
        sj: _,
        wU: function (t) {
            return (
                t ?? { input_tokens: 0, output_tokens: 0, cache_creation_input_tokens: 0, cache_read_input_tokens: 0 }
            );
        },
        wV: function (t, n) {
            return {
                input_tokens: t.input_tokens + n.input_tokens,
                output_tokens: t.output_tokens + n.output_tokens,
                cache_creation_input_tokens: t.cache_creation_input_tokens + n.cache_creation_input_tokens,
                cache_read_input_tokens: t.cache_read_input_tokens + n.cache_read_input_tokens,
            };
        },
    },
);
