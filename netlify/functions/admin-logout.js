exports.handler = async (event, context) => {
    // Clear cookie
    const cookie = `admin_authenticated=; Max-Age=0; Path=/; HttpOnly; SameSite=Strict`;
    
    return {
        statusCode: 302,
        headers: {
            'Set-Cookie': cookie,
            'Location': '/admin/login.html'
        }
    };
};