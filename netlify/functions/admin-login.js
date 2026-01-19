exports.handler = async (event, context) => {
    // Hanya handle POST request
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            body: 'Method Not Allowed'
        };
    }
    
    try {
        const { username, password } = JSON.parse(event.body);
        
        // Validasi credentials
        // DI PRODUCTION, GANTI DENGAN VALIDASI YANG LEBIH AMAN!
        const validUsername = process.env.ADMIN_USERNAME || 'admin';
        const validPassword = process.env.ADMIN_PASSWORD || 'admin123';
        
        if (username === validUsername && password === validPassword) {
            // Set cookie untuk session (30 menit)
            const cookie = `admin_authenticated=true; Max-Age=1800; Path=/; HttpOnly; SameSite=Strict`;
            
            return {
                statusCode: 200,
                headers: {
                    'Set-Cookie': cookie,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    success: true,
                    message: 'Login berhasil',
                    redirect: '/admin/dashboard.html'
                })
            };
        } else {
            return {
                statusCode: 401,
                body: JSON.stringify({
                    success: false,
                    message: 'Username atau password salah'
                })
            };
        }
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({
                success: false,
                message: 'Terjadi kesalahan server'
            })
        };
    }
};