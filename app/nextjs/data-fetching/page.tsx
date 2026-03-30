import React from "react";

const DataFetchingPage = () => {
  return (
    <div className="w-full flex flex-col">
      <div className="w-full p-4 flex flex-col border border-gray-600 rounded-xl">
        <h2>Tổng quan SWR</h2>
        <span>
          SWR (Stale-while-revalidate) là 1 thư viện React Hook dùng để fetch
          data. Nó sử dụng cơ chế cache và revalidation để giúp tối ưu hóa việc
          tải dữ liệu và giảm thiểu sự phụ thuộc vào internet
        </span>
        <span>SWR cung cấp các tính năng sau</span>
        <ul>
          <li>
            Tải dữ liệu trong khi đang revalidate dữ liệu cũ
            (stale-while-revalidate). SWR sẽ trả về dữ liệu cũ từ cache trong
            khi vẫn đang gửi yêu cầu fetch dữ liệu mới. Điều này giúp đảm bảo
            rằng người dùng luôn có dữ liệu để xem ngay cả khi yêu cầu fetch dữ
            liệu mới bị chậm trễ
          </li>
          <li>
            Tự động lưu trữ dữ liệu trong cache và cập nhật khi cần thiết. SWR
            sẽ tự động lưu trữ dữ liệu được fetch trong cache. Khi dữ liệu được
            thay đổi, SWR sẽ tự động revlidate dữ liệu và cập nhật cache. Điều
            này giúp giảm thiểu số lượng yêu cầu fetch dữ liệu cần thiết
          </li>
          <li>
            Tự động revalidate dữ liệu khi component được focus. SWR sẽ tự động
            revalidate dữ liệu khi component được focus. Điều này giúp đảm bảo
            rằng người dùng luôn có dự liệu mới nhất khi họ tương tác với
            component
          </li>
        </ul>
      </div>
    </div>
  );
};

export default DataFetchingPage;
