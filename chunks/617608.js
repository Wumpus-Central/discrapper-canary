r.d(
    t,
    {},
    {
        w: function (e) {
            if (null == e) return null;
            let t = null == e.messageId ? e.quote.length : 500;
            return {
                ...e,
                quote: e.quote.slice(0, t),
                ...(!0 === e.quoteTruncated || e.quote.length > t ? { quoteTruncated: !0 } : {}),
                authorName: e.authorName.slice(0, 100),
                channelName: e.channelName.slice(0, 100),
                ...(null == e.attachmentSummary ? {} : { attachmentSummary: e.attachmentSummary.slice(0, 200) }),
            };
        },
    },
);
