var s = r(78705);
function n(e) {
    return (
        "@" !== e &&
        !e.startsWith("-") &&
        !/[\s\u0000-\u001f\u007f`~^:?*\[\\]|\.\.|\u2026|@\{/.test(e) &&
        !/[.,;!?]$/.test(e) &&
        e.split("/").every((e) => e.length > 0 && !e.startsWith(".") && !e.endsWith(".lock"))
    );
}
function a(e) {
    if (e.includes("..") || e.includes("\u2026")) return;
    let t = e
        .trim()
        .replace(/^[`*~]+/, "")
        .replace(/[`*~.,;:!?]+$/, "");
    return n(t) ? t : void 0;
}
function l(e) {
    return e
        .replace(/[*`\uFE0F]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}
r.d(
    t,
    {},
    {
        BS: function (e) {
            let t = l(e).toLowerCase();
            return /^(?:merged|\ud83d\udea2)(?:\s|$)/u.test(t)
                ? "merged"
                : /^closed(?:\s|$)/.test(t)
                  ? "closed"
                  : /^(?:ci|checks?)(?:\s+checks?)?\s*(?::|\u2014|-)?\s*(?:failed|failing|failure)\b/.test(t)
                    ? "ci_failed"
                    : /^(?:in (?:the )?merge queue|merge queue(?:d)?|queued)(?:\s|$)/.test(t)
                      ? "merge_queue"
                      : /^(?:merge[- ]ready|ready to merge|\ud83d\udfe2)(?:\s|$)/u.test(t)
                        ? "merge_ready"
                        : /^(?:draft(?: pr)?|\u26aa)(?:\s|$)/u.test(t)
                          ? "draft"
                          : /^open(?:\s|$)/.test(t)
                            ? "open"
                            : void 0;
        },
        EJ: function (e) {
            let t = /(?:^|\s)\+([\d,]+)\s+[\u2212-]([\d,]+)(?:\s+\xb7\s+([\d,]+)\s+files?\b)?/.exec(e);
            if (null == t) return;
            let r = t.slice(1).map((e) => (null == e ? void 0 : Number(e.replaceAll(",", ""))));
            if (!r.some((e) => null != e && !Number.isSafeInteger(e)))
                return { additions: r[0], deletions: r[1], ...(null == r[2] ? {} : { changedFiles: r[2] }) };
        },
        IE: function (e) {
            return e.replace(/(^|\n)\s*(`{3,}|~{3,})[^\n]*\n[\s\S]*?\n\s*\2/g, "").split("\n");
        },
        K8: a,
        X5: l,
        Z7: function (e) {
            let t = /^\s*(?:\*\*)?(?:branch|head branch)\b\s*:?(?:\*\*)?\s*:?\s*(.+?)\s*$/im.exec(e)?.[1];
            return null == t ? void 0 : a((0, s.I)(t));
        },
        _Q: function (e) {
            try {
                let t = decodeURIComponent(e);
                return n(t) ? t : void 0;
            } catch {
                return;
            }
        },
        hN: function (e) {
            return /^https?:\/\/github\.com\/[^/?#]+\/[^/?#]+\/commits?(?:[/?#]|$)/i.test(e);
        },
        rL: function (e) {
            let t = l((0, s.I)(e));
            if (
                !(
                    "" === t ||
                    /^(?:(?:view|open|review|see)\s+(?:(?:this|the)\s+)?(?:change|pr|pull request|on GitHub)|(?:pr|pull request)\s*(?:description|body|details|link)?|draft PR|GitHub|(?:PR|pull request|issue)?\s*#?\d+|(?:[\w.-]+\/)?[\w.-]+\s*#\d+)$/i.test(
                        t,
                    )
                )
            )
                return t;
        },
        vC: n,
    },
);
