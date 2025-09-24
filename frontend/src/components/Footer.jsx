import React from "react";

const Footer = ({completedTaskCount = 0 , activeTaskCount = 0 } ) => {
    return (
        <>
        {(completedTaskCount + activeTaskCount  > 0) && (
            <div className="text-center">
                <p className="text-sm text-muted-foreground">
                    {completedTaskCount > 0 &&(
                        <>
                        Bạn đã hoàn thành {completedTaskCount} nhiệm vụ 
                        {activeTaskCount > 0 &&
                           ` , còn ${activeTaskCount} cần phải hoàn thành nữa`
                        }
                        </>
                    )}
                </p>

            </div>
            )
        }
        </>
    )
}


export default Footer