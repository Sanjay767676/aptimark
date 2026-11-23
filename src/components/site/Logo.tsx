import Image from 'next/image';
import Link from 'next/link';
import mark from '../../aptimarkogo.png';
import { cn } from '../../lib/utils';

export function Logo({ className, invert = false }: { className?: string; invert?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Aptimark Solutions — home"
      className={cn('inline-flex items-center gap-2.5 rounded-lg', className)}
    >
      <Image
        src={mark}
        alt=""
        width={36}
        height={36}
        priority
        className={cn('h-9 w-9 object-contain', invert ? 'invert' : 'mix-blend-multiply')}
      />
      <span className="font-display text-[1.15rem] font-semibold tracking-tight">
        Aptimark<span className="text-ember">.</span>
      </span>
    </Link>
  );
}
