npx prisma generate
npx prisma migrate dev --name init

npx prisma studio



    let a: any = prisma.invoiceSettings.createMany({
        data: printSettingsData.map(({ id, ...rest }) => ({
            ...rest,
            logoSize: rest.logoSize as "Small" | "Medium" | "Large",
            logoPosition: rest.logoPosition as "Left" | "Right",
            titlePosition: rest.titlePosition as "Left" | "Center" | "Right",
        }))
    })
    return a