import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

export default function BusyIndicator() {
  return (
    <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
      <Avatar size="xs">
        <AvatarImage src={import.meta.env.BASE_URL + "images/user/user-01.jpg"} alt="user one" />
        <AvatarFallback>U1</AvatarFallback>
        <AvatarBadge variant="busy" />
      </Avatar>
      <Avatar size="sm">
        <AvatarImage src={import.meta.env.BASE_URL + "images/user/user-01.jpg"} alt="user one" />
        <AvatarFallback>U1</AvatarFallback>
        <AvatarBadge variant="busy" />
      </Avatar>
      <Avatar>
        <AvatarImage src={import.meta.env.BASE_URL + "images/user/user-01.jpg"} alt="user one" />
        <AvatarFallback>U1</AvatarFallback>
        <AvatarBadge variant="busy" />
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src={import.meta.env.BASE_URL + "images/user/user-01.jpg"} alt="user one" />
        <AvatarFallback>U1</AvatarFallback>
        <AvatarBadge variant="busy" />
      </Avatar>
      <Avatar size="xl">
        <AvatarImage src={import.meta.env.BASE_URL + "images/user/user-01.jpg"} alt="user one" />
        <AvatarFallback>U1</AvatarFallback>
        <AvatarBadge variant="busy" />
      </Avatar>
    </div>
  );
}
