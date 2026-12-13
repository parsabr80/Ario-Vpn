import * as React from "react";
import Svg, { Path, Polyline } from "react-native-svg";

// تعریف Props برای کنترل ابعاد و رنگ از بیرون
interface DataUsageIconProps {
  width?: number | string;
  height?: number | string;
  color?: string; // رنگ اصلی آیکون (برای stroke)
}

const DataUsageIcon: React.FC<DataUsageIconProps> = ({
  width = 24, // ابعاد پیش‌فرض
  height = 24,
  color = "#f1f5f9", // رنگ پیش‌فرض برای تم تیره Ario VPN
  ...props // برای انتقال هر Prop اضافی دیگر
}) => (
  <Svg
    width={width} // ✅ استفاده از Prop
    height={height} // ✅ استفاده از Prop
    viewBox="0 0 24 24" // ابعاد ViewBox اصلی آیکون شما
    fill="none" // چون آیکون خطی است، fill را none می‌گذاریم
    {...props}
  >
    {/* خطوط عمودی */}
    <Path
      id="primary"
      d="M7,3V21m10,0V3"
      stroke={color} // ✅ استفاده مستقیم از stroke
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
    />
    
    {/* فلش پایینی */}
    <Polyline
      id="primary-2"
      data-name="primary"
      points="10 18 7 21 4 18"
      stroke={color} // ✅ استفاده مستقیم از stroke
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
    />
    
    {/* فلش بالایی */}
    <Polyline
      id="primary-3"
      data-name="primary"
      points="14 6 17 3 20 6"
      stroke={color} // ✅ استفاده مستقیم از stroke
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
    />
  </Svg>
);

export default DataUsageIcon;