/** Animated background: a moving light, a soft gold glow and slow gold specks.
 *  Positions come from the index, so server and browser render the same markup. */
export default function GoldDust({ count = 26 }: { count?: number }) {
  return (
    <div className="dust" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const size = 2 + (i % 4);
        return (
          <i
            key={i}
            style={{
              left: `${((i * 618 + 40) % 1000) / 10}%`,
              top: `${(i * 37 + 12) % 96}%`,
              width: size,
              height: size,
              animationDuration: `${9 + ((i * 7) % 9)}s`,
              animationDelay: `-${(i * 3) % 13}s`,
            }}
          />
        );
      })}
    </div>
  );
}
