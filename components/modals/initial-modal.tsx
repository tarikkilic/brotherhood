"use client";

import { useEffect, useState } from "react";
import { useModal } from "@/hooks/use-modal-store";

export const InitialModal = () => {
    const [isMounted, setIsMounted] = useState(false);

    const { onOpen } = useModal();

    useEffect(() => {
        setIsMounted(true);
        onOpen("createServer");
    }, [onOpen]);

    if (!isMounted) {
        return null;
    }

    return null;
}
