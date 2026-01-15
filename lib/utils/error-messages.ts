/**
 * Maps Supabase auth error messages to user-friendly Vietnamese messages
 */
export const getAuthErrorMessage = (error: string): string => {
    const errorMap: Record<string, string> = {
        // Login errors
        'Invalid login credentials': 'Email hoặc mật khẩu không đúng',
        'Email not confirmed': 'Vui lòng xác nhận email trước khi đăng nhập',
        'Invalid email': 'Email không hợp lệ',
        'User not found': 'Tài khoản không tồn tại',
        'Invalid password': 'Mật khẩu không đúng',
        'Email link is invalid or has expired': 'Liên kết email không hợp lệ hoặc đã hết hạn',
        'Token has expired or is invalid': 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại',

        // Registration errors
        'User already registered': 'Email này đã được đăng ký',
        'Password should be at least 6 characters': 'Mật khẩu phải có ít nhất 6 ký tự',
        'Signup requires a valid password': 'Vui lòng nhập mật khẩu hợp lệ',
        'Unable to validate email address': 'Email không hợp lệ',

        // Password reset errors
        'For security purposes, you can only request this after': 'Vui lòng đợi một chút trước khi yêu cầu lại',
        'Password update requires reauthentication': 'Vui lòng đăng nhập lại để đổi mật khẩu',
        'New password should be different from the old password': 'Mật khẩu mới phải khác mật khẩu cũ',

        // Session errors
        'Auth session missing': 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại',
        'Invalid Refresh Token': 'Phiên làm việc đã hết hạn. Vui lòng đăng nhập lại',
        'Refresh Token Not Found': 'Phiên làm việc không hợp lệ. Vui lòng đăng nhập lại',

        // Network & system errors
        'Network request failed': 'Lỗi kết nối mạng. Vui lòng kiểm tra internet',
        'Failed to fetch': 'Không thể kết nối đến server. Vui lòng thử lại',
        'Database error': 'Lỗi hệ thống. Vui lòng thử lại sau',
        'Too many requests': 'Quá nhiều yêu cầu. Vui lòng đợi một chút',

        // Rate limiting
        'Email rate limit exceeded': 'Đã gửi quá nhiều email. Vui lòng thử lại sau',
        'SMS rate limit exceeded': 'Đã gửi quá nhiều SMS. Vui lòng thử lại sau',
    };

    return mapError(error, errorMap);
};

/**
 * Maps database error messages to user-friendly Vietnamese messages
 */
export const getDatabaseErrorMessage = (error: string): string => {
    const errorMap: Record<string, string> = {
        // Permission errors
        'permission denied': 'Bạn không có quyền thực hiện thao tác này',
        'new row violates row-level security': 'Bạn không có quyền thêm dữ liệu này',
        'insufficient_privilege': 'Không đủ quyền truy cập',

        // Constraint errors
        'duplicate key': 'Dữ liệu đã tồn tại',
        'foreign key constraint': 'Không thể xóa vì có dữ liệu liên quan',
        'unique constraint': 'Giá trị này đã được sử dụng',
        'not-null constraint': 'Vui lòng điền đầy đủ thông tin',

        // Data errors
        'invalid input syntax': 'Dữ liệu không hợp lệ',
        'value too long': 'Dữ liệu quá dài',
        'numeric field overflow': 'Giá trị số quá lớn',

        // Connection errors
        'connection refused': 'Không thể kết nối database',
        'timeout': 'Kết nối hết thời gian chờ',
    };

    return mapError(error, errorMap);
};

/**
 * Maps general app error messages to user-friendly Vietnamese messages
 */
export const getAppErrorMessage = (error: string): string => {
    const errorMap: Record<string, string> = {
        // Learning errors
        'No words available': 'Không có từ nào để học',
        'List is empty': 'Danh sách trống',
        'No reviews due': 'Không có từ nào cần ôn tập',

        // Upload errors
        'File too large': 'File quá lớn (tối đa 5MB)',
        'Invalid file type': 'Loại file không hợp lệ',
        'Upload failed': 'Tải file thất bại. Vui lòng thử lại',

        // General errors
        'Not found': 'Không tìm thấy',
        'Unauthorized': 'Vui lòng đăng nhập để tiếp tục',
        'Forbidden': 'Bạn không có quyền truy cập',
        'Internal server error': 'Lỗi server. Vui lòng thử lại sau',
    };

    return mapError(error, errorMap);
};

/**
 * Generic error mapper - checks exact and partial matches
 */
function mapError(error: string, errorMap: Record<string, string>): string {
    // Check for exact matches first
    if (errorMap[error]) {
        return errorMap[error];
    }

    // Check for partial matches (case insensitive)
    const lowerError = error.toLowerCase();
    for (const [key, value] of Object.entries(errorMap)) {
        if (lowerError.includes(key.toLowerCase())) {
            return value;
        }
    }

    // Return original error if no mapping found
    return error;
}

/**
 * Universal error handler - automatically detects error type
 */
export const getErrorMessage = (error: unknown): string => {
    if (!error) return 'Đã xảy ra lỗi không xác định';

    const errorStr = typeof error === 'string' ? error : (error as Error).message || String(error);

    // Try auth errors first (most specific)
    const authMsg = getAuthErrorMessage(errorStr);
    if (authMsg !== errorStr) return authMsg;

    // Try database errors
    const dbMsg = getDatabaseErrorMessage(errorStr);
    if (dbMsg !== errorStr) return dbMsg;

    // Try app errors
    const appMsg = getAppErrorMessage(errorStr);
    if (appMsg !== errorStr) return appMsg;

    // Fallback
    return 'Đã xảy ra lỗi. Vui lòng thử lại';
};
