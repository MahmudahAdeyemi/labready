FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src
COPY LabReady.Api/LabReady.Api.csproj LabReady.Api/
RUN dotnet restore LabReady.Api/LabReady.Api.csproj
COPY LabReady.Api/ LabReady.Api/
RUN dotnet publish LabReady.Api/LabReady.Api.csproj -c Release -o /app

FROM mcr.microsoft.com/dotnet/aspnet:9.0
WORKDIR /app
COPY --from=build /app .
ENTRYPOINT ["sh", "-c", "dotnet LabReady.Api.dll --urls http://0.0.0.0:${PORT:-8080}"]