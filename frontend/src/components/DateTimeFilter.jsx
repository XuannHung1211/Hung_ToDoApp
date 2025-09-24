
import React from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { options } from "../lib/data"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

const DateTimeFilter = ({dateQuery , setDateQuery}) => {

    const [open, setOpen] = React.useState(false)
   

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    size='lg'
                    className="h-9"
                >
                    {
                        dateQuery ? options.find((options) => options.value === dateQuery)?.label : options[0].label
                    }
                    <ChevronsUpDown className="opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0">
                <Command>
                    <CommandList>
                        <CommandGroup>
                            {options.map((options) => (
                                <CommandItem
                                    key={options.value}
                                    value={options.value}
                                    onSelect={(currentValue) => {
                                        setDateQuery(currentValue)
                                        setOpen(false)
                                    }}
                                >
                                    {options.label}
                                    <Check
                                        className={cn(
                                            "ml-auto",
                                            dateQuery === options.value ? "opacity-100" : "opacity-0"
                                        )}
                                    />
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    )
}
export default DateTimeFilter