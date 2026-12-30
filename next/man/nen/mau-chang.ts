/* Màu theo chặng, chung cho biểu đồ cột ở trang Khóa học (khoa-hoc/KhoaHoc.tsx) và biểu đồ chặng ở Học thử, Học phí (khach/BieuDoChang.tsx):
   chặng thứ i của một kỳ thi luôn một màu ở mọi nơi. Theo ảnh anh gửi 30/12/2026: A1 → A2 xanh lá, A2 → B1 hồng, B1 → B2 xanh dương; màu tím cho chặng thứ tư.
   cot: cột đậm; nen, nut: nền thẻ, nút của tốc độ đầu và tốc độ sau; nhan: nền nhãn tốc độ, ô mốc trình độ; vien: viền mảnh quanh thẻ; chu: tên chặng, chữ nhãn.
   Chữ trắng trên nut, chữ nut trên nền trắng, chu trên nhan đều từ 4.5:1 */
export const MAU_TRINH_DO: { cot: string; nen: [string, string]; nut: [string, string]; nhan: string; vien: string; chu: string }[] = [
  { cot: '#9ADDAE', nen: ['#EBF6EE', '#E3F3E4'], nut: ['#13843C', '#166F33'], nhan: '#CEEBD5', vien: '#B5DDBF', chu: '#135F35' },
  { cot: '#FFA9CB', nen: ['#FFF0F7', '#FFEAF3'], nut: ['#DE2074', '#DE2074'], nhan: '#FDD5E6', vien: '#F6B9D3', chu: '#A32158' },
  { cot: '#A3C8FF', nen: ['#EDF6FF', '#DFF0FE'], nut: ['#1D4ED8', '#0277B5'], nhan: '#D0E4FC', vien: '#B2D1F2', chu: '#1D3693' },
  { cot: '#C9AEFF', nen: ['#F4EFFF', '#EAE1FF'], nut: ['#6B3BC9', '#5B2DB3'], nhan: '#E1D5FF', vien: '#CDBBF5', chu: '#4A2496' },
];
export const mauChang = (i: number) => MAU_TRINH_DO[i % MAU_TRINH_DO.length]!;
