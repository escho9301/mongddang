const INVITE_PATH = /^\/join\/[A-Za-z0-9]{6}\/?$/;

export default {
    async fetch(request, env, ctx) {
        ctx.passThroughOnException();
        const page = await fetch(request);
        const isInvite = INVITE_PATH.test(new URL(request.url).pathname);
        if (!isInvite || page.status !== 404) return page;
        return new Response(page.body, { status: 200, headers: page.headers });
    },
};
