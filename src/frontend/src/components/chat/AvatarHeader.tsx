interface AvatarHeaderProps {
  isSpeaking: boolean;
}

export default function AvatarHeader({ isSpeaking }: AvatarHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <img
        src={
          isSpeaking
            ? '/assets/generated/study-avatar-speaking.dim_512x512.png'
            : '/assets/generated/study-avatar-neutral.dim_512x512.png'
        }
        alt="Study Avatar"
        className="w-12 h-12 rounded-full shadow-sm"
      />
      <div>
        <h2 className="text-lg font-semibold text-foreground">Study Avatar</h2>
        <p className="text-sm text-muted-foreground">
          {isSpeaking ? 'Thinking...' : 'Ready to help you learn'}
        </p>
      </div>
    </div>
  );
}
