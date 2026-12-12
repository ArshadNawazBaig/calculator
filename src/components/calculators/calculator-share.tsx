'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import {
  Button,
  Dialog,
  DialogTrigger,
  Heading,
  Modal,
  ModalOverlay,
} from 'react-aria-components';
import { Check, Download, Link2, Share2, X } from 'lucide-react';
import socialIcons from '@/assets/social-icons.svg';
import { SpriteIcon } from '@/components/ui/tool-icon';
import type { calculatorShareData } from '@/lib/metadata';
import { useHydrated } from '@/lib/use-hydrated';
import styles from './calculator-share.module.css';

type ShareProps = ReturnType<typeof calculatorShareData>;

export function CalculatorShare(props: ShareProps) {
  const hydrated = useHydrated();
  return (
    <DialogTrigger>
      <Button
        type="button"
        className={styles.trigger}
        aria-label="Share calculator"
        isDisabled={!hydrated}
      >
        <Share2 size={17} aria-hidden="true" />
        Share on Social Media
      </Button>
      <ModalOverlay isDismissable className={styles.overlay}>
        <Modal className={styles.modal}>
          <Dialog className={styles.dialog}>
            <div className={styles.heading}>
              <Heading slot="title">Share calculator</Heading>
              <Button
                slot="close"
                aria-label="Close share dialog"
                className={styles.close}
              >
                <X size={20} aria-hidden="true" />
              </Button>
            </div>
            <SharePanel {...props} />
          </Dialog>
        </Modal>
      </ModalOverlay>
    </DialogTrigger>
  );
}

function PlatformIcon({
  name,
  symbol = name.toLowerCase(),
}: {
  name: string;
  symbol?: string;
}) {
  return (
    <span className={styles.logo} data-platform={name}>
      <SpriteIcon
        sprite={socialIcons}
        symbol={symbol}
        size={23}
        viewBox="0 0 16 16"
        fill="currentColor"
        stroke="none"
      />
    </span>
  );
}

// Prepare the displayed image before the tap so native sharing keeps user activation.
async function getShareFile(src: string, filename: string) {
  if (
    typeof navigator.share !== 'function' ||
    typeof navigator.canShare !== 'function'
  )
    return null;
  try {
    const response = await fetch(src);
    if (!response.ok) return null;
    const blob = await response.blob();
    if (!blob.type.startsWith('image/')) return null;
    const file = new File([blob], filename, { type: blob.type });
    return navigator.canShare({ files: [file] }) ? file : null;
  } catch {
    // The public image can still be downloaded when file sharing is blocked.
    return null;
  }
}

function SharePanel({ title, description, url, image }: ShareProps) {
  const [copied, setCopied] = useState(false);
  const [hint, setHint] = useState('Your inputs and results stay private.');
  const [shareFile, setShareFile] = useState<File | null>();
  const link = useRef<HTMLInputElement>(null);
  const src = new URL(image.url).pathname;
  const filename = src.split('/').pop()!;
  const caption = [title, description].join('\n');
  const linkAndCaption = new URLSearchParams({ url, text: caption });
  const platforms = [
    {
      name: 'Facebook',
      href:
        'https://www.facebook.com/sharer/sharer.php?' +
        new URLSearchParams({ u: url }),
    },
    {
      name: 'WhatsApp',
      href:
        'https://wa.me/?' + new URLSearchParams({ text: caption + '\n' + url }),
    },
    {
      name: 'Pinterest',
      href:
        'https://www.pinterest.com/pin/create/button/?' +
        new URLSearchParams({ url, media: image.url, description: caption }),
    },
    {
      name: 'X (Twitter)',
      symbol: 'twitter-x',
      href: 'https://x.com/intent/tweet?' + linkAndCaption,
    },
    { name: 'Telegram', href: 'https://t.me/share/url?' + linkAndCaption },
  ];

  async function shareToInstagram() {
    if (shareFile) {
      try {
        // Image-only targets can disappear from the share sheet if a URL is attached.
        setHint(
          'Choose Instagram in the share menu. To link a story, copy the link and paste it into the Link sticker.',
        );
        await navigator.share({ files: [shareFile] });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
        setShareFile(null);
      }
    }
    setHint(
      'Download the image and upload it to Instagram. For a story, paste the copied link into the Link sticker.',
    );
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
      setHint('The calculator link is selected. Copy it from the field below.');
      link.current?.focus();
      link.current?.select();
    }
  }

  return (
    <>
      <figure className={styles.card}>
        <Image
          unoptimized
          src={src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          onLoad={() => getShareFile(src, filename).then(setShareFile)}
          onError={() => setShareFile(null)}
        />
        <figcaption>
          <strong>{title}</strong>
          <p>{description}</p>
          <span>{new URL(url).hostname}</span>
        </figcaption>
      </figure>
      <div className={styles.platforms}>
        {platforms.map(({ name, href, symbol }) => (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer">
            <PlatformIcon name={name} symbol={symbol} />
            {name}
          </a>
        ))}
        <button
          type="button"
          onClick={shareToInstagram}
          disabled={shareFile === undefined}
        >
          <PlatformIcon name="Instagram" />
          Instagram
        </button>
      </div>
      <div role="status" className={styles.hint}>
        {hint}
      </div>
      <div className={styles.link}>
        <input
          ref={link}
          aria-label="Calculator link"
          readOnly
          value={url}
          onFocus={(event) => event.currentTarget.select()}
        />
        <button
          type="button"
          className="button button-primary"
          onClick={copyLink}
          aria-live="polite"
        >
          {copied ? (
            <Check size={16} aria-hidden="true" />
          ) : (
            <Link2 size={16} aria-hidden="true" />
          )}
          {copied ? 'Copied' : 'Copy link'}
        </button>
      </div>
      <a className={styles.download} href={src} download={filename}>
        <Download size={16} aria-hidden="true" />
        Download image
      </a>
    </>
  );
}
