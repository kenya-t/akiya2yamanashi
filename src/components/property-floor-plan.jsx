const plans = {
  '5DK': { left: ['和室', '和室', '洋室'], right: ['DK', '洋室', '洋室'] },
  '3DK': { left: ['和室', '洋室'], right: ['DK', '洋室'] },
  '4DK': { left: ['洋室', '洋室'], right: ['DK', '和室', '洋室'] },
  '4LDK': { left: ['和室', '洋室'], right: ['LDK', '洋室', '洋室'] },
  '5K': { left: ['和室', '和室', '洋室'], right: ['キッチン', '和室', '洋室'] },
  '2LDK': { left: ['LDK'], right: ['洋室', '洋室'] },
}

function PlanRoom({ x, y, width, height, label, fill, doorSide }) {
  const doorX = doorSide === 'right' ? x + width : x
  const doorY = y + height * 0.65
  const doorHinge = doorSide === 'right' ? doorX - 10 : doorX + 10

  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill={fill} stroke="#50645a" strokeWidth={1.5} />
      {doorSide && (
        <g fill="none">
          <path d={['M', doorX, doorY - 8, 'v', 16].join(' ')} stroke="#fffdf8" strokeWidth={3} />
          <path
            d={['M', doorX, doorY + 8, 'Q', doorHinge, doorY + 6, doorHinge, doorY - 8, 'H', doorX].join(' ')}
            stroke="#75847a" strokeWidth={1}
          />
        </g>
      )}
      <text x={x + width / 2} y={y + height / 2} dominantBaseline="central" textAnchor="middle">
        {label}
      </text>
    </g>
  )
}

function PlanWing({ rooms, x, height, doorSide }) {
  const roomHeight = height / rooms.length

  return rooms.map((label, index) => (
    <PlanRoom
      key={label + index}
      x={x}
      y={20 + index * roomHeight}
      width={129}
      height={roomHeight}
      label={label}
      doorSide={doorSide}
      fill={label === '和室' ? '#e1ead6' : label.includes('K') || label === 'キッチン' ? '#f5e7cb' : '#fbf4e6'}
    />
  ))
}

export function PropertyFloorPlan({ layout, thumbnail = false }) {
  const plan = plans[layout]

  return (
    <svg
      className="property-floor-plan"
      viewBox="0 0 360 250"
      role={thumbnail ? undefined : 'img'}
      aria-hidden={thumbnail || undefined}
      aria-label={thumbnail ? undefined : layout + 'の間取り図（参考図）'}
    >
      <rect x="9" y="9" width="342" height="232" rx="10" fill="#fffdf8" />
      {plan && (
        <g fontSize="12" fontWeight="600" fill="#33483d">
          <rect x="20" y="20" width="320" height="204" fill="#fffaf0" stroke="#50645a" strokeWidth={2} />
          <PlanWing rooms={plan.left} x={20} height={204} doorSide="right" />
          <PlanWing rooms={plan.right} x={211} height={161} doorSide="left" />
          <PlanRoom x={211} y={181} width={43} height={43} label="洗面" fill="#e5f0ee" doorSide="left" />
          <PlanRoom x={254} y={181} width={43} height={43} label="浴室" fill="#e5f0ee" />
          <PlanRoom x={297} y={181} width={43} height={43} label="トイレ" fill="#e5f0ee" />
          <text x="180" y="119" textAnchor="middle">廊下</text>
          <PlanRoom x={149} y={191} width={62} height={33} label="玄関" fill="#e6ebdf" />
          <path d="M171 191H189" stroke="#fffdf8" strokeWidth={2} />
          <path d="M166 224H194" stroke="#fffdf8" strokeWidth={3} />
          <path d="M166 224H194" stroke="#789184" strokeWidth={1} strokeDasharray="3 2" />
        </g>
      )}
    </svg>
  )
}
