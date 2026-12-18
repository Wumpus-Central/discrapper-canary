r.d(
    t,
    {},
    {
        m: function (e) {
            switch (e.kind) {
                case "pr_opened":
                    return { openedAsDraft: /draft/i.test(e.label) };
                case "page_revision":
                    return { publishedRevision: /\bv\d+\b/.exec(e.label)?.[0] };
                case "pr_reviewed":
                    return { commented: /\bcommented\b/i.test(e.label) };
                default:
                    return {};
            }
        },
    },
);
