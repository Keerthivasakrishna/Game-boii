export default function CabinetFrame({ children, accentColor = '#39ff14' }) {
  return (
    <div
      className="cabinet-frame crt-monitor"
      style={{
        position: 'relative',
        borderColor: accentColor,
        boxShadow: `
          inset 0 20px 40px rgba(0, 0, 0, 0.8),
          0 20px 40px rgba(${accentColor === '#39ff14' ? '57, 255, 20' :
            accentColor === '#00f5ff' ? '0, 245, 255' :
              '255, 0, 255'
          }, 0.2)`
      }}
    >
      <div
        className="scanlines"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: 'none'
        }}
      />
      {children}
    </div>
  );
}