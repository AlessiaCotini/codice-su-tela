# compila, con l'SDK completo
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY Portfolio.Api.csproj .
RUN dotnet restore
COPY . .
RUN dotnet publish -c Release -o /app

# esegue, con il solo runtime
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app .
ENTRYPOINT ["dotnet", "Portfolio.Api.dll"]