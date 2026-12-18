r(321073);
var n = r(522847),
    a = r(332766),
    i = r(961431),
    o = r(468164);
r.d(
    t,
    {},
    {
        KH: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : n.p6,
                r = [],
                a = null == e ? void 0 : t(e),
                i = e?.pullRequest?.branch ?? e?.branch;
            return (
                null != a && r.push({ id: "copy-path", label: "Copy path", value: a.path }),
                null != i &&
                    e?.kind === "pull_request" &&
                    r.push({ id: "copy-branch", label: "Copy branch name", value: i }),
                e?.subconversation != null &&
                    r.push({ id: "copy-thread-id", label: "Copy thread ID", value: e.subconversation.threadId }),
                e?.kind === "task" &&
                    null != e.task &&
                    r.push({ id: "copy-task-id", label: "Copy task ID", value: e.task.id }),
                e?.kind === "page" &&
                    null != e.page &&
                    r.push({ id: "copy-page-id", label: "Copy page ID", value: e.page.slug }),
                e?.pullRequest != null &&
                    null == i &&
                    r.push({ id: "copy-pr-number", label: "Copy PR number", value: String(e.pullRequest.number) }),
                r
            );
        },
        LE: function (e, t) {
            if (e?.subconversation != null)
                return { id: "copy-thread-id", label: "Copy thread ID", value: e.subconversation.threadId };
            if (null != t) return { id: "copy-path", label: "Copy path", value: t.path };
            if (e?.kind === "task" && null != e.task)
                return { id: "copy-task-id", label: "Copy task ID", value: e.task.id };
            if (e?.kind === "pull_request") {
                let t = e.pullRequest?.branch ?? e.branch;
                return null != t
                    ? { id: "copy-branch", label: "Copy branch name", value: t }
                    : null != e.pullRequest
                      ? { id: "copy-pr-number", label: "Copy PR number", value: String(e.pullRequest.number) }
                      : void 0;
            }
            if (e?.kind === "page" && null != e.page)
                return { id: "copy-page-id", label: "Copy page ID", value: e.page.slug };
        },
        jF: function (e) {
            return e?.kind === "subconversation"
                ? "Open conversation"
                : e?.kind === "scheduled_run"
                  ? "Open"
                  : e?.kind === "task"
                    ? "Open task"
                    : e?.kind === "page"
                      ? "Open page"
                      : e?.kind === "pull_request"
                        ? "Open pull request"
                        : "Open link";
        },
        lM: function (e, t) {
            return e?.kind !== "page" &&
                (e?.pullRequest?.latestMentionMessageId == null || (0, o.ci)(e.pullRequest, { trackedPullRequests: t }))
                ? e?.kind === "subconversation"
                    ? "Jump to spawn message"
                    : "Jump to message"
                : "Jump to latest message";
        },
        mg: function (e, t, r) {
            let o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : n.p6;
            return e?.pullRequest != null
                ? (0, i.yP)(e, t, r)
                : e?.page != null
                  ? { ...e, messageId: (0, a.Yj)(e) }
                  : e?.context?.sourceMessageId != null && null != o(e)
                    ? { messageId: e.context.sourceMessageId, channelId: e.context.sourceChannelId ?? e.channelId }
                    : e;
        },
        wz: function (e, t) {
            if (e?.page?.statusCardMessageId != null)
                return { messageId: e.page.statusCardMessageId, channelId: e.channelId };
            if (e?.pullRequest == null) return;
            let r = (0, i._h)(e);
            return r?.messageId === t?.messageId && r?.channelId === t?.channelId ? void 0 : r;
        },
    },
);
