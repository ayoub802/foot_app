import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { SentIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const CommentGame = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div>
        <h1 className="text-white">Match Comment</h1>
      </div>
      <div className="max-w-2xl mx-auto">
        <div className="mt-4">
          <CommentInput />
          <CommentItems />
        </div>
      </div>
    </div>
  );
};

const CommentItems = () => {
  return (
    <div className="flex items-start gap-5">
      <div>
        <Avatar className="rounded-full w-10 h-10">
          <AvatarImage
            src="https://github.com/shadcn.png"
            alt="@evilrabbit"
            className="object-contain w-full h-full"
          />
          <AvatarFallback>ER</AvatarFallback>
        </Avatar>
      </div>
      <div>
        <div className="flex items-center gap-2.5 mb-2">
          <h3 className="text-[#9da0a2] text-xs font-medium">Commenter Name</h3>
          <div className="w-0.5 h-0.5 rounded-full bg-white" />
          <h3 className="text-[#9da0a2] text-xs font-normal">Jun 23, 2025</h3>
        </div>
        <p className="text-sm text-white leading-6 font-light">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
          consectetur, nunc at commodo facilisis, enim nisi aliquet enim, nec
          tincidunt nisi nunc euismod nisi. Donec vel ligula a quam facilisis
          commodo
        </p>
      </div>
    </div>
  );
};

const CommentInput = () => {
  return (
    <div className="flex items-start gap-5 mb-10 w-full">
      <div>
        <Avatar className="rounded-full w-10 h-10">
          <AvatarImage
            src="https://github.com/shadcn.png"
            alt="@evilrabbit"
            className="object-contain w-full h-full"
          />
          <AvatarFallback>ER</AvatarFallback>
        </Avatar>
      </div>

      <div className="w-full">
        <div className="w-full border border-[#282929] bg-[#28292950] rounded-lg">
          <Textarea
            placeholder="Type your message here."
            className="bg-transparent pt-3 border-transparent shadow-none resize-none min-h-24 focus:ring-0 focus-visible:ring-0 focus-within:border-none focus:border-none text-white focus-within:ring-0 focus-within:border-transparent focus-within:shadow-none"
          />

          <div className="w-full max-w-max ml-auto px-4 pb-4">
            <button className="max-w-full w-10 h-10 rounded-full shadow-2xl bg-[#e9fb65] flex items-center justify-center">
              <HugeiconsIcon
                icon={SentIcon}
                size={20}
                color="#000000"
                strokeWidth={1.5}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CommentGame;
