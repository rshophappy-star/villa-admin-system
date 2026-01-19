// Authentication menggunakan Netlify Functions
// Lebih aman karena berjalan di server-side

exports.handler = async (event, context) => {
    // Cek jika sudah login melalui cookie
    const isLoggedIn = event.headers.cookie?.includes('admin_authenticated=true');
    
    // Jika belum login, redirect ke halaman login
    if (!isLoggedIn) {
        return {
            statusCode: 302,
            headers: {
                'Location': '/admin/login.html',
                'Cache-Control': 'no-cache'
            }
        };
    }
    
    // Jika sudah login, lanjutkan ke dashboard
    // Netlify akan serve file static secara otomatis
    return {
        statusCode: 200,
        body: 'Authorized'
    };
};