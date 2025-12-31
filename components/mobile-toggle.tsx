import { Menu } from "lucide-react";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

interface MobileToggleProps {
    navigation: React.ReactNode;
    server: React.ReactNode;
}

export const MobileToggle = ({ navigation, server }: MobileToggleProps) => {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu />
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 flex gap-0">
                <div className="w-[72px]">
                    {navigation}
                </div>
                {server}
            </SheetContent>
        </Sheet>
    );
};
