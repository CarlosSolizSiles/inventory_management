"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Home,
  Folder,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  LucideProps,
  Boxes,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { cn } from "@/lib/utils";

const MotionLink = motion.create(Link);

export default function SidebarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <TooltipProvider delayDuration={0}>
      <div className="flex h-screen bg-background text-foreground">
        <motion.aside
          animate={{ width: collapsed ? 70 : 260 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="flex flex-col border-r bg-linear-to-b from-background to-muted/20 backdrop-blur-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-3 h-14">
            <AnimatePresence>
              {!collapsed && (
                <motion.h2
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="text-lg font-semibold tracking-tight bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent"
                >
                  Mi App
                </motion.h2>
              )}
            </AnimatePresence>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCollapsed(!collapsed)}
              className="hover:bg-muted/50 absolute right-4.5"
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </Button>
          </div>

          <Separator />

          {/* Navigation */}
          <ScrollArea className="flex-1 px-2 py-3">
            <div className="space-y-1">
              <SidebarItem
                icon={Home}
                label="Inicio"
                href="/"
                collapsed={collapsed}
              />

              <SidebarItem
                icon={Boxes}
                label="Nuevo producto"
                href="/add/product"
                collapsed={collapsed}
              />

              <SidebarItem
                icon={Settings}
                label="Configuración"
                href="/configuracion"
                collapsed={collapsed}
              />
            </div>
          </ScrollArea>

          <Separator />
        </motion.aside>

        {/* Content */}
        <main className="flex-1 overflow-hidden">{children}</main>
      </div>
    </TooltipProvider>
  );
}

function SidebarItem({
  icon: Icon,
  label,
  href,
  collapsed,
}: {
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
  label: string;
  href: string;
  collapsed: boolean;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <MotionLink
          href={href}
          layout
          whileTap={{ scale: 0.98 }}
          className={cn(
            "relative flex flex-nowrap w-full items-center gap-3 rounded-xl px-3 h-9 py-2 text-sm font-medium transition-all",
            "hover:bg-muted/40",
            isActive && "bg-blue-500/10 text-blue-500 dark:text-blue-400",
            collapsed && "justify-center",
          )}
        >
          {isActive && (
            <motion.div
              layoutId="sidebar-indicator"
              transition={{
                type: "spring",
                stiffness: 500,
                damping: 35,
              }}
              className="absolute left-0 inset-y-0 my-auto h-6 w-1 rounded-r-full bg-blue-500"
            />
          )}

          <Icon className="h-4 w-4 shrink-0" />

          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -5 }}
                className="whitespace-nowrap overflow-hidden min-w-0 absolute left-10"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </MotionLink>
      </TooltipTrigger>

      {collapsed && <TooltipContent side="right">{label}</TooltipContent>}
    </Tooltip>
  );
}
