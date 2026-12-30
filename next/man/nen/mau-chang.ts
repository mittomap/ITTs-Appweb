/* Màu theo trình độ, chung cho biểu đồ cột ở trang Khóa học (khoa-hoc/KhoaHoc.tsx) và biểu đồ chặng ở Học thử, Học phí (khach/BieuDoChang.tsx):
   chặng thứ i của một kỳ thi luôn một màu ở mọi nơi. cot: cột đậm; nen: nền thẻ, tốc độ đầu nhạt hơn, tốc độ sau đậm hơn; dam: nút, chữ màu
   (chữ trắng trên dam, chữ dam trên nền trắng và trên nen đều từ 4.5:1) */
export const MAU_TRINH_DO: { cot: string; nen: [string, string]; dam: string }[] = [
  { cot: '#9BD5FF', nen: ['#E1F2FF', '#C3E5FF'], dam: '#0B5CAD' },
  { cot: '#C9AEFF', nen: ['#EFE8FF', '#DCCEFF'], dam: '#5B2DB3' },
  { cot: '#FFA9CB', nen: ['#FFE7F0', '#FFCDE0'], dam: '#A81D56' },
  { cot: '#86DDCB', nen: ['#DFF7F1', '#BDEBE0'], dam: '#0B6A58' },
];
export const mauChang = (i: number) => MAU_TRINH_DO[i % MAU_TRINH_DO.length]!;
