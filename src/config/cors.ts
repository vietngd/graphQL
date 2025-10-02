// Cấu hình CORS cho phép tất cả các origin
export const corsOptions = {
  origin: (
    origin: string | undefined,
    callback: (err: Error | null, allow?: boolean) => void
  ) => {
    // Cho phép tất cả các origin (bao gồm cả localhost với bất kỳ port nào)
    callback(null, true);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
  // Không khai báo allowedHeaders/exposedHeaders để cors tự động phản chiếu
  // các header được yêu cầu từ trình duyệt (tránh lỗi preflight thiếu header)
  optionsSuccessStatus: 200, // Một số trình duyệt cũ (IE11, các SmartTVs) choke on 204
  preflightContinue: false,
};
